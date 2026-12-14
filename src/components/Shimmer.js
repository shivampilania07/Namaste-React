const Shimmer = () => {
  return (
    <div className="flex flex-wrap gap-4">
      {Array(10)
        .fill("")
        .map((_, index) => (
          <div
            className="w-64 h-64 bg-gray-200 animate-pulse rounded-lg"
            key={index}
          ></div>
        ))}
    </div>
  );
};

export default Shimmer;
