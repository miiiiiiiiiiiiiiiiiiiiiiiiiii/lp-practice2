const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));

gulp.task("default", function () {
  return gulp.watch("style.scss", function () {
    return gulp
      .src("style.scss")
      .pipe(sass({ outputStyle: "expanded" }).on("error", sass.logError))
      .pipe(gulp.dest("css"));
  });
});