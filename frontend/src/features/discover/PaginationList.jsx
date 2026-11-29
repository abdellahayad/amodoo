import { ChevronsLeft, ChevronsRight } from "lucide-react";

function handlePagination(add, setFechData, pageOption, setPageOption) {
  setPageOption((prev) => {
    if (prev.page + add > 0) {
      setFechData(true);
      console.log(prev);
      return { ...prev, page: prev.page + add, op: "change"};
    }
    else
      return prev;
  })

}
export default function PaginationList({ pageOption, setFechData, setPageOption }) {
  return (
    <div className="m-auto">
      <ul className="flex gap-[1rem]">
        <button onClick={() => handlePagination(-1, setFechData, pageOption, setPageOption)}  className="rounded-sm bg-white px-3 py-1 font-bold">
          Prev
        </button>
        <li className=" pr-4 pl-4 h-[3rem] bg-white bg-white px-3 py-1 font-bold text-[1.5rem] rounded-sm flex justify-center items-center">
          {pageOption.page}
        </li>
        <button onClick={() => handlePagination(1, setFechData, pageOption, setPageOption)} className="rounded-sm bg-white px-3 py-1 font-bold">
          Next
        </button>
      </ul>
    </div>
  );
}
