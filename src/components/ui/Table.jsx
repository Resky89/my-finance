import React from "react";
import PropTypes from "prop-types";
import { useTheme } from "../../hooks/useTheme";

/**
 * Komponen Table yang reusable
 */
const Table = ({
  columns,
  data,
  onRowClick,
  className = "",
  emptyMessage = "Tidak ada data",
  isLoading = false,
  loadingMessage = "Memuat data...",
}) => {
  useTheme(); // Initialize theme context without destructuring unused variable
  
  if (isLoading) {
    return (
      <div className="w-full text-center py-4 sm:py-8 bg-white dark:bg-gray-800 rounded-lg shadow">
        <p className="text-sm text-gray-500 dark:text-gray-400">{loadingMessage}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full text-center py-4 sm:py-8 bg-white dark:bg-gray-800 rounded-lg shadow">
        <p className="text-sm text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                scope="col"
                className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                style={column.width ? { width: column.width } : {}}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() => onRowClick && onRowClick(row)}
              className={onRowClick ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" : ""}
            >
              {columns.map((column, colIndex) => (
                <td 
                  key={colIndex} 
                  className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-xs sm:text-sm md:text-base whitespace-normal sm:whitespace-nowrap dark:text-gray-200"
                >
                  {column.render ? column.render(row) : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

Table.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      header: PropTypes.string.isRequired,
      accessor: PropTypes.string,
      render: PropTypes.func,
      width: PropTypes.string,
    })
  ).isRequired,
  data: PropTypes.array.isRequired,
  onRowClick: PropTypes.func,
  className: PropTypes.string,
  emptyMessage: PropTypes.string,
  isLoading: PropTypes.bool,
  loadingMessage: PropTypes.string,
};

export default Table;
