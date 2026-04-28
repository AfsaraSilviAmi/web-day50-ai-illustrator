import Banner from "@/components/Banner";
import Image from "next/image";

export default async function Home() {
  //const res = await fetch("http://localhost:3000/data.json")
 // const photos = await res.json();
  //const topPhotos = await photos.slice(0,8)
  return (
    <div>
      <Banner></Banner>
      {/* {
        topPhotos.map(photo => <div key={photo.id}>{photo.title}</div>)
      } */}
    </div>
  );
}
