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

  // Use a ref to store loaded images to avoid unnecessary re-renders
  const loadedImagesRef = useRef<Set<string>>(new Set());

  // Perbaikan: setSelectedImage langsung, loader hanya jika image belum pernah dimuat
  const handleImageClick = useCallback(
    (index: number) => {
      const imageSrc = data[index].src;

      // Jika sudah pernah dimuat, langsung tampilkan tanpa delay/loader
      if (loadedImagesRef.current.has(imageSrc)) {
        setSelectedImage(index);
        setImageLoading(false);
        return;
      }

      // Jika belum pernah dimuat, tampilkan loader, lalu setSelectedImage
      setImageLoading(true);
      setSelectedImage(index);
    },
    [data]
  );

  // Dipanggil saat <Image /> onLoad, tandai sudah dimuat dan matikan loader
  const handleImageLoad = useCallback(() => {
    if (selectedImage !== null) {
      const currentImageSrc = data[selectedImage].src;
      loadedImagesRef.current.add(currentImageSrc);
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
