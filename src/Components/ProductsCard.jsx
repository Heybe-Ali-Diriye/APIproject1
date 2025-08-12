function ProductCard(props) {
  return (
    <div className="relative flex flex-col">
      <div className="flex flex-col items-center w-[313.5px] h-[420.75px] bg-[#F1F1F1] p-[17px]">
        <div className="flex flex-col items-center justify-between">
          <img src={props.ImageURL} className={`${props.ImageClassName}`} />
        </div>
      </div>
      <div className="flex flex-col items-center px-[38px] py-[27px] bg-white gap-2.5">
        <p className="flex w-[200px] text-center text-[15px] items-center justify-center">{props.title}</p>
        <div className="flex gap-[11px] items-center justify-center font-semibold">
          <span className="text-[15px]">${props.price}</span>
        </div>
      </div>
    </div>
  )
}


export default ProductCard