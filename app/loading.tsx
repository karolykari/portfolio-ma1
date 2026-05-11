const LoadingKomponens = function({kepKomptolSzazalek}){
    return (
<progress id="file" max="100" value={kepKomptolSzazalek}>{kepKomptolSzazalek}%</progress>
    )
}
export default LoadingKomponens;