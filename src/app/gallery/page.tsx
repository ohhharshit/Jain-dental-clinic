import { ImageGallery } from "@/components/ui/image-gallery";
import { FaImages } from "react-icons/fa";

export const metadata = {
  title: "Gallery | V Smile Dental Care",
  description: "Explore our modern dental clinic facilities, treatment rooms, and patient care environment at V Smile Dental Care, Meerut.",
};

export default function GalleryPage() {
  return (
    <main className="gallery-page-wrapper">
      {/* Hero Header */}
      <div className="gallery-page-header">
        <div className="gallery-header-icon">
          <FaImages size={32} />
        </div>
        <span className="gallery-page-tag">OUR CLINIC</span>
        <h1 className="gallery-page-title">Clinic Gallery</h1>
        <p className="gallery-page-desc">
          A visual tour of our state-of-the-art facilities, treatment rooms,
          and the care environment at V Smile Dental Care, Meerut.
        </p>
        <div className="gallery-title-underline" />
      </div>

      {/* Gallery Grid */}
      <ImageGallery />
    </main>
  );
}
