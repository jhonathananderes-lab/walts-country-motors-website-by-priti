import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RootLayout } from "@/layouts/RootLayout";
import { Meta } from "@/components/seo/Meta";
import HomePage from "@/pages/HomePage";
import AboutPage, { metadata as aboutMeta } from "@/pages/AboutPage";
import GalleryPage, { metadata as galleryMeta } from "@/pages/GalleryPage";
import AreasWeServePage, { metadata as areasMeta } from "@/pages/AreasWeServePage";
import ContactPage, { metadata as contactMeta } from "@/pages/ContactPage";
import BookingPage, { metadata as bookingMeta } from "@/pages/BookingPage";
import UsedCarsPage, { metadata as usedCarsMeta } from "@/pages/UsedCarsPage";
import ServicesPage, { metadata as servicesMeta } from "@/pages/ServicesPage";
import NotFoundPage from "@/pages/NotFoundPage";
import { ServicePage } from "@/pages/ServicePage";
import { homeMetadata } from "@/lib/seo";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route
            path="/"
            element={
              <>
                <Meta meta={homeMetadata} />
                <HomePage />
              </>
            }
          />
          <Route
            path="/services"
            element={
              <>
                <Meta meta={servicesMeta} />
                <ServicesPage />
              </>
            }
          />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route
            path="/about"
            element={
              <>
                <Meta meta={aboutMeta} />
                <AboutPage />
              </>
            }
          />
          <Route
            path="/gallery"
            element={
              <>
                <Meta meta={galleryMeta} />
                <GalleryPage />
              </>
            }
          />
          <Route
            path="/areas-we-serve"
            element={
              <>
                <Meta meta={areasMeta} />
                <AreasWeServePage />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Meta meta={contactMeta} />
                <ContactPage />
              </>
            }
          />
          <Route
            path="/booking"
            element={
              <>
                <Meta meta={bookingMeta} />
                <BookingPage />
              </>
            }
          />
          <Route
            path="/used-cars-for-sale"
            element={
              <>
                <Meta meta={usedCarsMeta} />
                <UsedCarsPage />
              </>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
