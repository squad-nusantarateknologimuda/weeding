import { useCallback, useState } from "react";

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
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [imageLoading, setImageLoading] = useState<boolean>(false);

  const handleImageClick = useCallback(
    (index: number) => {
      const imageSrc = data[index].src;

      if (!loadedImages.has(imageSrc)) {
        setImageLoading(true);
      }
      setSelectedImage(index);
    },
    [data, loadedImages]
  );

  const handleImageLoad = useCallback(() => {
    if (selectedImage !== null) {
      const currentImageSrc = data[selectedImage].src;
      setLoadedImages((prev) => new Set(prev).add(currentImageSrc));
    }
    setImageLoading(false);
  }, [data, selectedImage]);

  return {
    selectedImage,
    imageLoading,
    handleImageClick,
    handleImageLoad,
    setSelectedImage,
  };
}
