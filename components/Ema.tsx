"use client";
import React from "react";
import Image from "next/image";
import imgPath from "../public/ema.png";
import Link from "next/link";
import { FaRegHeart } from "react-icons/fa";
import { GoComment } from "react-icons/go";
import { useEma } from "@/contexts/EmaContext";

interface EmaPlaque {
  id: string;
  content: string;
  author: string;
  createdAt: string;
  likes: number;
  imgStyle?: string;
  bottomBarStyle?: string;
  link?: string | null;
}

const truncateContent = (text: string) => {
  const words = text.split(" ");
  if (words.length > 10) {
    return words.slice(0, 10).join(" ") + "...";
  }
  return text;
};

const Ema: React.FC<EmaPlaque> = ({
  id,
  content,
  author,
  createdAt,
  likes,
  imgStyle,
  bottomBarStyle,
  link,
}) => {
  const emaContext = useEma();

  const heartClickHandler = () => {
    console.log("heart clicked");
  };

  const plaqueClickHandler = () => {
    emaContext.setIsCommentClicked(false);
  };

  const commentClickHandler = () => {
    emaContext.setIsCommentClicked(true);
  };

  return (
    <div className="" key={id}>
      <div className="relative w-full flex justify-center items-center ">
        <Image src={imgPath} quality={100} alt="Ema" className={imgStyle} />
        {link ? (
          <Link
            href={`/ema-content/${id}`}
            className="absolute inset-0 mt-16 flex flex-col justify-center items-center hover:cursor-pointer"
          >
            <p className="text-black italic text-xs sm:text-sm overflow-hidden break-words text-center mx-4">
              {truncateContent(content)}
            </p>
          </Link>
        ) : (
          <div className="absolute inset-0 flex flex-col justify-end items-center ">
            <div className="flex flex-col justify-between p-2 resize-none w-80 h-44 bg-transparent text-black italic text-xs sm:text-sm overflow-hidden break-words text-center mx-4 rounded-sm overflow-y-scroll">
              <div>{content}</div>
              {createdAt && author && (
                <div className="flex justify-between w-full">
                  <div className="text-right text-black text-sm m-4">
                    {createdAt}
                  </div>
                  <div className="text-right text-black text-sm m-4">
                    {author}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div
        className={`${bottomBarStyle} flex justify-between m-auto text-xs sm:text-sm`}
      >
        <div>
          <div className="flex justify-center items-center m-2 gap-2">
            <button>
              <FaRegHeart
                className="text-xl hover:cursor-pointer"
                onClick={heartClickHandler}
              />
            </button>
            <p className="text-red-400">{likes}</p>
          </div>
        </div>
        <div className="m-2">
          {link ? (
            <Link
              href={link}
              onClick={commentClickHandler}
              aria-label="Open ema comments"
            >
              <GoComment className="text-xl hover:cursor-pointer" />
            </Link>
          ) : (
            <button
              type="button"
              aria-label="Toggle comment form"
              aria-expanded={emaContext.isCommentClicked}
              onClick={() =>
                emaContext.setIsCommentClicked(!emaContext.isCommentClicked)
              }
            >
              <GoComment className="text-xl hover:cursor-pointer" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Ema;
