export default function LaptopSkeleton() {
  return (
    <div className="border border-[#E2E2E5] rounded-[4px] p-5 bg-white flex flex-col justify-between animate-pulse">
      <div>
        <div className="flex justify-between items-start mb-3">
          <div className="h-4 bg-[#EAEAEA] rounded w-20"></div>
          <div className="h-6 bg-[#EAEAEA] rounded w-24"></div>
        </div>
        <div className="h-5 bg-[#EAEAEA] rounded w-3/4 mb-1"></div>
        <div className="h-3 bg-[#EAEAEA] rounded w-1/3 mb-4"></div>

        <div className="border-t border-b border-[#F0F0F2] py-3.5 my-3 grid grid-cols-2 gap-y-2.5 gap-x-2 text-xs">
          <div>
            <div className="h-2.5 bg-[#EAEAEA] rounded w-12 mb-1.5"></div>
            <div className="h-3.5 bg-[#EAEAEA] rounded w-24"></div>
          </div>
          <div>
            <div className="h-2.5 bg-[#EAEAEA] rounded w-12 mb-1.5"></div>
            <div className="h-3.5 bg-[#EAEAEA] rounded w-20"></div>
          </div>
          <div>
            <div className="h-2.5 bg-[#EAEAEA] rounded w-12 mb-1.5"></div>
            <div className="h-3.5 bg-[#EAEAEA] rounded w-20"></div>
          </div>
          <div>
            <div className="h-2.5 bg-[#EAEAEA] rounded w-12 mb-1.5"></div>
            <div className="h-3.5 bg-[#EAEAEA] rounded w-24"></div>
          </div>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between gap-2">
        <div className="h-8 bg-[#EAEAEA] rounded w-28"></div>
        <div className="h-8 bg-[#EAEAEA] rounded w-24"></div>
      </div>
    </div>
  );
}
