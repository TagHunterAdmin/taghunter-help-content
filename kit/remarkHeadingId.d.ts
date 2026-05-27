// Type declaration for the plain-JS remark plugin (kept .js so the Node generator can
// import it too). Typed loosely as a unified plugin factory — assignable to
// react-markdown's PluggableList without pulling in `unified` types.
declare const remarkHeadingId: () => (tree: unknown) => void;
export default remarkHeadingId;
