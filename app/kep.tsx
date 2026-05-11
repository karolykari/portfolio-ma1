import LoadingKomponens from './loading';
const Kep = function({kepekEgyediLeirasa, kepekEgyediUrl, pagetolKapottSzazalek}:string){
return (
    <div>
    <img src={kepekEgyediUrl}></img>
    <p>{kepekEgyediLeirasa}</p>
    <LoadingKomponens kepKomptolSzazalek={pagetolKapottSzazalek}/>
    </div>
)
}
export default Kep;

    