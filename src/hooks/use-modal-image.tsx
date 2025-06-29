import { useCallback, useState, useRef } from "react";

interface UseModalImageProps<T extends { src: string }> {
  data: T[];
}

interface UseModalImageReturn {
  selectedImage: number | null;
  imageLoading: boolean;
  handleImageClick: (index: number) => void;
  handleImageLoad: () => void;
  setSelectedImage: (index: number | null) => void;
}

export function useModalImage<T extends { src: string }>({
  data,
}: UseModalImageProps<T>): UseModalImageReturn {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [imageLoading, setImageLoading] = useState<boolean>(false);

  // Store loaded images to avoid unnecessary re-renders
  const loadedImagesRef = useRef<Set<string>>(new Set());

  // Show loader only if image belum pernah di-load
  const handleImageClick = useCallback(
    (index: number) => {
      setSelectedImage(index);
      const src = data[index]?.src;
      if (src && !loadedImagesRef.current.has(src)) {
        setImageLoading(true);
      } else {
        setImageLoading(false);
      }
    },
    [data]
  );

  // Called on <Image /> onLoad, mark as loaded and hide loader
  const handleImageLoad = useCallback(() => {
    if (selectedImage !== null) {
      const currentImageSrc = data[selectedImage].src;
      loadedImagesRef.current.add(currentImageSrc);
    }
    setImageLoading(false);
  }, [data, selectedImage]);

  // If user closes modal, also stop loader
  const customSetSelectedImage = useCallback((index: number | null) => {
    setSelectedImage(index);
    if (index === null) setImageLoading(false);
  }, []);

  return {
    selectedImage,
    imageLoading,
    handleImageClick,
    handleImageLoad,
    setSelectedImage: customSetSelectedImage,
  };
}
