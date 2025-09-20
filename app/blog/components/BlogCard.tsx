interface BlogCardProp {
  id: string;
  title: string;
}

export default function BlogCard({ id, title }: BlogCardProp) {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 m-4">
      <div className="p-5">
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h5>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          ID: {id}
        </p>
      </div>
    </div>
  );
}
