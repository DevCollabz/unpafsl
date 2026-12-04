import type { GalleryAlbum, GalleryPhoto } from "@/types";

/*
  Albums and photos from unpaf.info/projects-8 (files in /public/media/gallery).
  To add an album: put photos in public/media/gallery/<id>/01.jpg, 02.jpg...,
  add an entry below, and add its title to gallery.albums.<id> in all three
  files in messages/.
*/
const photos = (folder: string, count: number): GalleryPhoto[] =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return { id: `${folder}-${n}`, src: `/media/gallery/${folder}/${n}.jpg` };
  });

export const albums: GalleryAlbum[] = [
  {
    id: "colombo-launch",
    date: "2023-11-03",
    cover: "/media/gallery/colombo-launch/02.jpg",
    photos: photos("colombo-launch", 23),
    story: "colombo-launch-2023",
  },
  {
    id: "arts-music-festival",
    date: "2024-08-03",
    cover: "/media/gallery/arts-music-festival/01.jpg",
    photos: photos("arts-music-festival", 14),
    story: "arts-music-festival-2024",
  },
  {
    id: "vancouver-leaders",
    date: "2024-06-13",
    cover: "/media/gallery/vancouver-leaders/06.jpg",
    photos: photos("vancouver-leaders", 13),
    story: "vancouver-leaders-2024",
  },
  {
    id: "africa-renaissance",
    date: "2024-05-31",
    cover: "/media/gallery/africa-renaissance/01.jpg",
    photos: photos("africa-renaissance", 24),
    story: "africa-renaissance-2024",
  },
  {
    id: "vancouver-symposium",
    cover: "/media/gallery/vancouver-symposium/01.jpg",
    photos: photos("vancouver-symposium", 10),
  },
];

export function findAlbum(id: string) {
  return albums.find((a) => a.id === id);
}
