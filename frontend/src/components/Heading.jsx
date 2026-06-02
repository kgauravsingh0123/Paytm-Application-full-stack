import PropTypes from "prop-types";
export function Heading({label}){
    return <div className="text-bold text-2xl pt-6">
        {label}
    </div>
}
Heading.propTypes = {
    label: PropTypes.string.isRequired
};