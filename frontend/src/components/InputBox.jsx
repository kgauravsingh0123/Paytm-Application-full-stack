import PropTypes from "prop-types";
export function InputBox({label,placeholder}){
    return <div>
        <div className="font-medium text-sm text-left py-2">
            {label}
        </div>
        <input placeholder={placeholder} className="border-rounded w-full px-2 py-1 border-slate-200" />
    </div>
}
InputBox.propTypes = {
    label: PropTypes.string.isRequired,
    placeholder: PropTypes.string.isRequired
};