import React from "react";
import PropTypes from "prop-types";

/**
 * Komponen Card yang reusable
 */
const Card = ({
  children,
  title,
  subtitle,
  className = "",
  headerClassName = "",
  bodyClassName = "",
  footerClassName = "",
  footer,
  ...props
}) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden ${className}`}
      {...props}
    >
      {(title || subtitle) && (
        <div className={`px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700 ${headerClassName}`}>
          {title && (
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
          )}
          {subtitle && <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
        </div>
      )}

      <div className={`p-3 sm:p-4 ${bodyClassName}`}>{children}</div>

      {footer && (
        <div className={`px-3 sm:px-4 py-2 sm:py-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700 ${footerClassName}`}>
          {footer}
        </div>
      )}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.node,
  subtitle: PropTypes.node,
  className: PropTypes.string,
  headerClassName: PropTypes.string,
  bodyClassName: PropTypes.string,
  footerClassName: PropTypes.string,
  footer: PropTypes.node,
};

export default Card;
