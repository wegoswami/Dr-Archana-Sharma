import { GalleryItem } from '../types/clinic';
import { ALL_CLINIC_PHOTOS } from './clinicPhotos';

export const GALLERY_ITEMS: GalleryItem[] = ALL_CLINIC_PHOTOS.map((photo) => ({
  id: photo.id,
  title: photo.title,
  category: photo.category,
  branch: photo.branch,
  imageUrl: photo.jpgSrc,
  webpUrl: photo.webpSrc,
  width: photo.width,
  height: photo.height,
  fitMode: photo.fitMode,
  aspectClass: photo.aspectClass,
  alt: photo.alt,
  caption: photo.caption,
  isPlaceholder: false,
}));
