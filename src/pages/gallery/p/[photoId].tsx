import type { GetStaticProps, NextPage } from 'next';
import { useRouter } from 'next/router';

import Carousel from '@/components/gallery/Carousel';
import Seo from '@/components/seo/seo';

import GALLERY_JSON from '@/public/gallery/images.json';
import { safeLqip, safeProbe } from '@/utils/imageFetch';
import type { ImageProps } from '@/utils/types';

type Props = { currentPhoto: ImageProps; images: ImageProps[] };

const PhotoPage: NextPage<Props> = ({ currentPhoto, images }) => {
  const router = useRouter();
  const photoId =
    typeof router.query.photoId === `string` ? router.query.photoId : ``;
  const index =
    photoId === ``
      ? 0
      : Math.max(
          0,
          images.findIndex((img) => img.id === photoId),
        );

  return (
    <>
      <Seo
        templateTitle="Gallery"
        templateDescription="A collection of photos from the FAIR Data Innovations Hub"
        templateUrl={`https://fairdataihub.org/gallery/p/${photoId || currentPhoto.id}`}
        templateImage="https://kalai.fairdataihub.org/api/generate?app=fairdataihub&title=GalleryI&org=fairdataihub"
      />

      <div className="mx-auto p-4">
        <h1 className="sr-only">Photo Gallery</h1>

        <Carousel images={images} index={index} />
      </div>
    </>
  );
};

export default PhotoPage;

export const getStaticProps: GetStaticProps<Props> = async (context) => {
  const flat: ImageProps[] = [];

  const sorted_GALLERY_JSON = [...GALLERY_JSON].sort((a, b) =>
    a.date && b.date ? (a.date > b.date ? 1 : -1) : 0,
  );

  sorted_GALLERY_JSON.forEach((event) => {
    event.images.forEach((img) => {
      flat.push({
        id: img.id,
        folder: event.folder,
        name: img.name,
        alt: img.alt,
        description: event.description,
        date: event.date,
        width: 0,
        height: 0,
        blurDataUrl: ``,
      });
    });
  });

  const idParam = (context.params as { photoId: string }).photoId;
  const currentPhoto = flat.find((img) => img.id === idParam);

  if (!currentPhoto) {
    return { notFound: true };
  }

  const imageUrl = encodeURI(
    `https://cdn.fairdataihub.org/gallery/${currentPhoto.folder}/${currentPhoto.name}`,
  );

  const { width, height } = await safeProbe(imageUrl);

  const blurDataUrl = await safeLqip(imageUrl);

  currentPhoto.width = width;
  currentPhoto.height = height;
  currentPhoto.blurDataUrl = blurDataUrl;
  return { props: { currentPhoto, images: flat } };
};

export async function getStaticPaths() {
  const paths: { params: { photoId: string } }[] = [];

  const sorted_GALLERY_JSON = [...GALLERY_JSON].sort((a, b) =>
    a.date && b.date ? (a.date > b.date ? 1 : -1) : 0,
  );

  sorted_GALLERY_JSON.forEach((event) => {
    event.images.forEach((img) => {
      paths.push({ params: { photoId: img.id } });
    });
  });

  return { paths, fallback: false };
}
