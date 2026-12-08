export default function CoverFooter() {
  return (
    <footer className="cover-footer">

      <div className="footer-brand">
        <h3>Swarn Earth</h3>
        <p>A little step towards your goal</p>
      </div>

      <div className="footer-center">
        ROOTED IN CULTURE. BUILT FOR TOMORROW.
      </div>

      <div className="footer-copyright">
        <p>
          © {new Date().getFullYear()} Swarn Earth.
        </p>

        <p>All rights reserved.</p>
      </div>

    </footer>
  );
}