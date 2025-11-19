import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// NOTE: This is not a robust check, but it prevents a runtime error
// if a placeholder image is not found.
export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages || [];
