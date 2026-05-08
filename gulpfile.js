const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));

function compileSass() {
  return gulp
    .src("style.scss")
    .pipe(sass({ outputStyle: "expanded" }).on("error", sass.logError))
    .pipe(gulp.dest("css"));
}

function watchSass() {
  gulp.watch("style.scss", compileSass);
}

exports.default = gulp.series(compileSass, watchSass);