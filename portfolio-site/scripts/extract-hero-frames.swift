import AVFoundation
import CoreFoundation
import CoreGraphics
import Foundation
import ImageIO

func image(at time: CMTime, from generator: AVAssetImageGenerator) async throws -> CGImage {
  try await withCheckedThrowingContinuation { continuation in
    generator.generateCGImageAsynchronously(for: time) { frame, _, error in
      if let error {
        continuation.resume(throwing: error)
      } else if let frame {
        continuation.resume(returning: frame)
      } else {
        continuation.resume(throwing: NSError(domain: "HeroFrameExtraction", code: 1))
      }
    }
  }
}

guard CommandLine.arguments.count == 3 else {
  fputs("Usage: swift scripts/extract-hero-frames.swift <video-file> <output-directory>\n", stderr)
  exit(2)
}

let source = URL(fileURLWithPath: CommandLine.arguments[1])
let output = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
let framesPerSecond = 24.0
let quality = 0.70
let asset = AVURLAsset(url: source)
let duration = CMTimeGetSeconds(try await asset.load(.duration))
let videoTrack = try await asset.loadTracks(withMediaType: .video).first
guard let videoTrack else { throw NSError(domain: "HeroFrameExtraction", code: 2) }

let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true
generator.requestedTimeToleranceBefore = .zero
generator.requestedTimeToleranceAfter = .zero
try FileManager.default.createDirectory(at: output, withIntermediateDirectories: true)

for file in try FileManager.default.contentsOfDirectory(at: output, includingPropertiesForKeys: nil)
  where file.lastPathComponent.hasPrefix("frame_") && file.pathExtension == "avif" {
  try FileManager.default.removeItem(at: file)
}

let frameCount = Int((duration * framesPerSecond).rounded(.down))
for index in 0..<frameCount {
  let time = CMTime(seconds: Double(index) / framesPerSecond, preferredTimescale: 60_000)
  let frame = try await image(at: time, from: generator)
  let filename = String(format: "frame_%04d.avif", index + 1)
  let destinationURL = output.appendingPathComponent(filename) as CFURL
  guard let destination = CGImageDestinationCreateWithURL(destinationURL, "public.avif" as CFString, 1, nil) else {
    throw NSError(domain: "HeroFrameExtraction", code: 3)
  }
  CGImageDestinationAddImage(destination, frame, [kCGImageDestinationLossyCompressionQuality: quality] as CFDictionary)
  guard CGImageDestinationFinalize(destination) else {
    throw NSError(domain: "HeroFrameExtraction", code: 4)
  }
}

let size = try await videoTrack.load(.naturalSize)
print("Extracted \(frameCount) AVIF frames at \(Int(framesPerSecond)) FPS from \(Int(size.width))×\(Int(size.height)) footage.")
