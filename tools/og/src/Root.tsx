import { Still } from "remotion";
import { Og } from "./Og";

/** Open Graph estándar: 1200 x 630. */
export const Root = () => <Still id="og" component={Og} width={1200} height={630} />;
