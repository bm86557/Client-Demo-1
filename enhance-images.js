// Image Enhancement Script using Sharp
// This script upscales and enhances images while maintaining quality

import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, extname } from 'path';

const PUBLIC_DIR = './public';
const IMAGES_TO_ENHANCE = ['web4.webp', 'website3.jpg'];

// Configuration for enhancement
const UPSCALE_FACTOR = 4; // 4x upscale
const QUALITY = 95; // High quality output

async function enhanceImage(imagePath, imageName) {
  console.log(`\n📸 Processing: ${imageName}`);
  
  try {
    const image = sharp(imagePath);
    const metadata = await image.metadata();
    
    console.log(`   Current: ${metadata.width}x${metadata.height}px`);
    
    const newWidth = metadata.width * UPSCALE_FACTOR;
    const newHeight = metadata.height * UPSCALE_FACTOR;
    
    console.log(`   Target:  ${newWidth}x${newHeight}px (${UPSCALE_FACTOR}x upscale)`);
    
    // Determine output format and settings
    const ext = extname(imageName).toLowerCase();
    const outputName = imageName.replace(/\.(webp|jpg|jpeg)$/, '-enhanced$&');
    const outputPath = join(PUBLIC_DIR, outputName);
    
    let enhancedImage = image
      .resize(newWidth, newHeight, {
        kernel: 'lanczos3', // Best quality interpolation
        fit: 'fill'
      })
      .sharpen({
        sigma: 1.5,
        m1: 0.5,
        m2: 2.5
      });
    
    // Apply format-specific optimizations
    if (ext === '.webp') {
      enhancedImage = enhancedImage.webp({
        quality: QUALITY,
        effort: 6,
        smartSubsample: true
      });
    } else if (ext === '.jpg' || ext === '.jpeg') {
      enhancedImage = enhancedImage.jpeg({
        quality: QUALITY,
        mozjpeg: true,
        progressive: true
      });
    }
    
    await enhancedImage.toFile(outputPath);
    
    // Get output file stats
    const stats = await stat(outputPath);
    const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
    const sizeKB = (stats.size / 1024).toFixed(0);
    
    console.log(`   ✅ Enhanced! New size: ${sizeKB} KB (${sizeMB} MB)`);
    console.log(`   Saved to: ${outputPath}`);
    console.log(`   ⚠️  Replace the original manually or rename this file`);
    
    return true;
  } catch (error) {
    console.error(`   ❌ Error processing ${imageName}:`, error.message);
    return false;
  }
}

async function main() {
  console.log('╔════════════════════════════════════════════════╗');
  console.log('║   Image Enhancement Script                     ║');
  console.log('║   Homeowner Relief Network                     ║');
  console.log('╚════════════════════════════════════════════════╝');
  
  console.log(`\n🔧 Settings:`);
  console.log(`   Upscale Factor: ${UPSCALE_FACTOR}x`);
  console.log(`   Quality: ${QUALITY}%`);
  console.log(`   Interpolation: Lanczos3 (best quality)`);
  
  console.log(`\n📁 Processing ${IMAGES_TO_ENHANCE.length} images from ${PUBLIC_DIR}...\n`);
  
  let successCount = 0;
  
  for (const imageName of IMAGES_TO_ENHANCE) {
    const imagePath = join(PUBLIC_DIR, imageName);
    const success = await enhanceImage(imagePath, imageName);
    if (success) successCount++;
  }
  
  console.log('\n' + '═'.repeat(50));
  console.log(`✨ Enhancement complete!`);
  console.log(`   Success: ${successCount}/${IMAGES_TO_ENHANCE.length} images`);
  console.log('\n💡 Next steps:');
  console.log('   1. Enhanced files saved with "-enhanced" suffix');
  console.log('   2. Delete the old images and rename enhanced ones:');
  console.log('      - Delete: web4.webp and website3.jpg');
  console.log('      - Rename: web4-enhanced.webp → web4.webp');
  console.log('      - Rename: website3-enhanced.jpg → website3.jpg');
  console.log('   3. Run: npm run dev to preview');
  console.log('   4. Originals backed up in public/originals-backup/');
  console.log('═'.repeat(50) + '\n');
}

main().catch(error => {
  console.error('\n❌ Fatal error:', error);
  process.exit(1);
});
