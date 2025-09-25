"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import { IconType } from "react-icons";

const IconWrapper = ({ icon: Icon }: { icon: IconType }) => (
  <span className="mr-2 inline-flex items-center">
    <Icon size={20} />
  </span>
);

const NotFoundPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-4 flex justify-center">
          <Image
            src="/images/error.svg"
            alt="404 Not Found"
            width={384} // md:w-96
            height={384}
            className="w-64 md:w-96"
          />
        </div>

        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Oops! Page Not Found
          </h1>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <IconWrapper icon={FiHome} />
            Go to Homepage
          </Link>

          <button
            onClick={() => router.back()}
            className="inline-flex items-center justify-center w-full bg-white text-gray-700 px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors font-medium"
          >
            <IconWrapper icon={FiArrowLeft} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
