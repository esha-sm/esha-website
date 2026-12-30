import Image from "next/image";

export default function VisionBoardWorkshopPage() {
  return (
    <>
      <div className="about-reference-breadcrumb play-article-crumb">
        <a href="/#lab">LAB</a>
        <span>/</span>
        <strong>VISION BOARD WORKSHOP</strong>
      </div>

      <h1 className="lab-workshop-title">the vision board workshop</h1>
      <p className="lab-workshop-copy">
        This is the 2027 board I made with it.
      </p>

      <figure className="lab-workshop-board">
        <Image
          src="/lab/esha-2027-board.jpg"
          alt="Esha's 2027 vision board, a collage of travel, health, Italy, and personal goals"
          width={2200}
          height={1524}
          priority
        />
      </figure>

      <div className="lab-workshop-try">
        <p className="lab-workshop-copy">You can make yours here.</p>
      </div>

      <div className="lab-workshop-maker">
        <iframe
          src="https://thevisionboard.xyz"
          title="Make your vision board"
          allow="clipboard-read; clipboard-write"
        />
      </div>
    </>
  );
}
