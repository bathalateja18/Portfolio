import style from '../Res/resume.module.css'
const MyResumePDF = '/Teja_Bathala_Software_Engineer.pdf'

let Resume = () => {
  const fileName = "Teja_Bathala_Resume.pdf";

  // Function to view the PDF in a new tab
  const handleView = () => {
    window.open(MyResumePDF, "_blank", "noopener,noreferrer");
  };
    // Function to download the PDF safely
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = MyResumePDF;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

    return(
        <>  
        <div className={style.Resume}>
            <div className={style.title}>
                <h1>Resume</h1>
            </div>
            <div className={style.view}>
                 <button className={style.btn_border_reveal} id={style.btn}  onClick={handleView} >  View Resume</button>
       </div>
            <div className={style.download}>
                     <button className={style.btn_border_reveal}  onClick={handleDownload} > Download Resume</button>
                 </div>
        </div>
        </>
    )
}
export default Resume