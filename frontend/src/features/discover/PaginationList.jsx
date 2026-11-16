import { ChevronsLeft, ChevronsRight } from "lucide-react";
function handlePagination(add, setFechData, pageOption, setPageOption) {
  if (pageOption.page + add > 0) {
    setPageOption({ page: pageOption.page + add, total: pageOption.total, sortBy: pageOption.sortBy })
    setFechData(true);
  }
}
export default function PaginationList({ pageOption, setFechData, setPageOption }) {
  return (
    <div className="m-auto">
      <ul className="flex gap-[1rem]">
        <button onClick={() => handlePagination(-1, setFechData, pageOption, setPageOption)}>
          <ChevronsLeft
            size="3rem"
            className="border-2 border-pivot cursor-pointer rounded-sm bg-white p-2"
          />
        </button>
        <li className="border-2 border-pivot pr-4 pl-4 h-[3rem] bg-white rounded-sm text-[2rem] flex justify-center items-center">
          {pageOption.page}
        </li>
        <button onClick={() => handlePagination(1, setFechData, pageOption, setPageOption)}>
          <ChevronsRight
            size="3rem"
            className="border-2 border-pivot cursor-pointer rounded-sm bg-white p-2"
          />
        </button>
      </ul>
    </div>
  );
}
