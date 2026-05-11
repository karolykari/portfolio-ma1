import Kep from "./kep";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
  <Kep kepekEgyediLeirasa={"MACSKA"} kepekEgyediUrl='https://cms.static.marquardmedia.hu/data/cikk/188/188001.775x400.jpg' pagetolKapottSzazalek="20"/> 
  <Kep kepekEgyediLeirasa={"NAGYFÜLÜ EGÉRKE"} kepekEgyediUrl='https://www.erdekesvilag.hu/kepek2/furcsa-allatok/allatok-26.jpg'  pagetolKapottSzazalek="50" /> 
  <Kep kepekEgyediLeirasa={"NYUSZI"}kepekEgyediUrl='https://bhrabbitrescue.org/wp-content/uploads/2015/02/Bunny-Macro-Wallpaper-HD.jpg'  pagetolKapottSzazalek="10" />
        
    </div>
  );
}
