import Image from "next/image";

export function Wordmark(): React.JSX.Element {
  return (
    <>
      <Image
        src="/images/arrowhead-wordmark-horizontal-fullcolor.svg"
        alt="Arrowhead Research"
        width={842.64}
        height={125.14}
        className="h-auto w-48 dark:hidden"
      />
      <Image
        src="/images/arrowhead-wordmark-horizontal-reversed.svg"
        alt="Arrowhead Research"
        width={842.64}
        height={125.14}
        className="hidden h-auto w-48 dark:block"
      />
    </>
  );
}
