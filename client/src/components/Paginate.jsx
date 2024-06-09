/* eslint-disable react/prop-types */
import ReactPaginate from "react-paginate";

const Paginate = ({ pageCount, handlePageClick }) => {
	return (
		<ReactPaginate
			previousLabel={"Previous"}
			nextLabel={"Next"}
			breakLabel={"..."}
			pageCount={pageCount}
			marginPagesDisplayed={2}
			pageRangeDisplayed={5}
			onPageChange={handlePageClick}
			containerClassName={"flex justify-end items-center space-x-2"}
			pageClassName={"page-item"}
			pageLinkClassName={
				"py-1 px-3 border border-blue-gray-100 rounded outline-none"
			}
			previousClassName={"page-item"}
			previousLinkClassName={"py-1 px-3 border rounded"}
			nextClassName={"page-item"}
			nextLinkClassName={"py-1 px-3 border rounded"}
			breakClassName={"page-item"}
			breakLinkClassName={"py-1 px-3 border rounded"}
			activeClassName={"active"}
			activeLinkClassName={"bg-green-500 border-none text-white"}
			disabledClassName={"opacity-50 cursor-not-allowed"}
			initialPage={0}
		/>
	);
};

export default Paginate;
