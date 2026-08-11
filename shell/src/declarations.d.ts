declare module "gallery/PhotoGrid" {
  const PhotoGrid: import("react").ComponentType<{}>;
  export default PhotoGrid;
}

declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}
