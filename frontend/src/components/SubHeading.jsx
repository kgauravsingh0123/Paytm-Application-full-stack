import PropTypes from "prop-types";
export function SubHeading({label}){
    return <div className="text-md text-slate-500  px-4 pt-1 pb-4">
        {label}
    </div>
}
SubHeading.propTypes = {
    label: PropTypes.string.isRequired
};