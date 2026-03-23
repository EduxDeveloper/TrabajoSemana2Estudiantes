import react from "react";

    const Boton = ({label, onClick})=>{
    return(
        <><div>
        <button onClick={onClick} className='btn btn-primary'>{label}</button>
        </div>
        </>
    )}

export default Boton;