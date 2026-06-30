import BlogSidebar from '../components/blog/BlogSidebar';

export default function Blog() {
  return (
    <section className="blogpage section">
      <div className="containers">
        <div className="wrap_background_aside margin-bottom-0">
          <div className="container">
            <h1 className="title_page text-center">Tin tức</h1>
            <div className="row blog-list">
              <div className="col-lg-9 col-12 content-blog">
                <div className="row">
                  <div className="section col-12">
                    <p>Danh mục này đang cập nhật bài viết</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-12 left-content sidebar">
                <BlogSidebar />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
