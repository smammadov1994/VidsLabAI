/** The VidsLab mark as the live site serves it (24px, 1x/2x/3x PNGs). */
export function BrandMark() {
  return (
    <img
      src="/logo/vidslab-mark-32.png"
      srcSet="/logo/vidslab-mark-32.png 1x, /logo/vidslab-mark-64.png 2x, /logo/vidslab-mark-96.png 3x"
      width="24"
      height="24"
      alt=""
      draggable="false"
    />
  );
}
