interface PageNumberBar {
  pageNum: number
  prevPage: number
  pages: number[]
  totalPages: number
  nextPage: number
  pageChangeHandler?: (newPageNum: number) => void | null
}

export default PageNumberBar;