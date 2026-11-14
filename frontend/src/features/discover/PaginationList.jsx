import { ChevronsLeft, ChevronsRight } from "lucide-react";
function handlePagination(setPageIndex, add, fetchData) {
  fetchData(add);
}
export default function PaginationList({ setPageIndex, pageIndex, fetchData }) {
  return (
    <div className="m-auto">
      <ul className="flex gap-[1rem]">
        <button onClick={() => handlePagination(setPageIndex, -1, fetchData)}>
          <ChevronsLeft
            size="3rem"
            className="border-2 border-pivot cursor-pointer rounded-sm bg-white p-2"
          />
        </button>
        <li className="border-2 border-pivot pr-4 pl-4 h-[3rem] bg-white rounded-sm text-[2rem] flex justify-center items-center">
          {pageIndex}
        </li>
        <button onClick={() => handlePagination(setPageIndex, 1, fetchData)}>
          <ChevronsRight
            size="3rem"
            className="border-2 border-pivot cursor-pointer rounded-sm bg-white p-2"
          />
        </button>
      </ul>
    </div>
  );
}
