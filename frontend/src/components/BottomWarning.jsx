import { Link } from "react-router-dom";
import PropTypes from "prop-types";
 export function BottomWarning({label,buttonText,to}){
   return <div> 
    <div  className="text-sm flex justify-center py-2">
        {label}
    </div>
    <Link to={to} className="pointer underline pl-1 cursor-pointer">
    {buttonText}
    </Link>
   </div>
 }
 BottomWarning.propTypes = {
  label: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired
};