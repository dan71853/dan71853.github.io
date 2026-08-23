import img from "./thumbnail.jpg";

import Img01 from "./Img-01.jpg";
import Img02 from "./Img-02.jpg";
import Img03 from "./Img-03.jpg";
import Img04 from "./Img-04.jpg";
import Img05 from "./Img-05.jpg";
import Img06 from "./Img-06.jpg";
import Img07 from "./Img-07.jpg";
import Img08 from "./Img-08.jpg";
import Img09 from "./Img-09.jpg";
import Img10 from "./Img-10.jpg";
import Img11 from "./Img-11.jpg";
import Img12 from "./Img-12.jpg";
import Img13 from "./Img-13.jpg";

export const page = () => {
  return (
    <>
      <div style={{ textAlign: "left" }}>
        <h1>Tablet Repair</h1>
        <h2> Initial Testing</h2>
        I have an old Samsung Galaxy TabA (SM-P55). After around 5 years the
        battery started to drain rather rapidly. <br />
        Even when the tablet was fully powered off it would loos about 20%
        overnight.
        <br />
        I had got the battery replaced, this helped a bit but it was still
        draining quickly.
        <br />
        I did a quick test where I charged up the battery, then unplugged it
        form the main board. The battery did not drain over a few days so I was
        confidant there was a problem on the PCB rather than the battery. I
        opened it up and used a thermal camera to see if there was any hot
        spots.
        <br />
        The main PCB had multiple EMI shields which is reflective to thermal
        energy, so I put some masking tape on top of the shields to stop the
        reflections. I could see something under this shield was heating up.
        <br />
        <figure>
          <img src={Img01} height={500} />
          <figcaption>Initial Inspection</figcaption>
        </figure>
        <h2> PCB Removal</h2>I disconnected the battery first by lifting the
        connector upwards. And then removed the 11 screws that held the battery
        in place.
        <figure>
          <img src={Img02} height={500} />{" "}
          <figcaption>Disconnect Battery</figcaption>
        </figure>
        Next step is to remove the main PCB, I don't want to damage the screen
        underneath when I apply heat.
        <figure>
          <img src={Img03} height={500} />{" "}
          <figcaption>Main PCB Removal</figcaption>
        </figure>
        Starting at the bottom, remove the following connectors and screws:
        <br />
        1. Screen connector
        <br />
        2. White antenna
        <br />
        3. Bottom PCB connector
        <br />
        <figure>
          <img src={Img04} height={500} />
          <figcaption>Main PCB Removal</figcaption>
        </figure>
        4. Black antenna
        <figure>
          <img src={Img05} height={500} />
          <figcaption>Main PCB Removal</figcaption>
        </figure>
        5. Screen connector, had to lift tape
        <br />
        6. Front camera, remove camera completely
        <figure>
          <img src={Img06} height={500} />
          <figcaption>Main PCB Removal</figcaption>
        </figure>
        7. Top connector
        <br />
        8. Motor connector NOTE: Lever on back of connector, opposite to 6<br />
        9. Screw
        <br />
        10. Screw
        <br />
        11. Screw
        <br />
        12. Screw
        <br />
        13. Rear camera on other side
        <br />
        Once all connectors are disconnected, remove the PCB and flip it. Remove
        the camera on the other side.
        <figure>
          <img src={Img07} height={500} />
          <figcaption>Main PCB Removal</figcaption>
        </figure>
        <h2> Desolder Shield </h2>
        With the PCB disconnected, desolder the shield. I used a hot air station
        at 350 C and a large nozzle. Used a low fan speed to avoid blowing any
        small components away.
        <br />
        This took a while but was able to start at one end and slowly pry it off
        with no damage.
        <figure>
          <img src={Img08} height={500} />
          <figcaption>Shield Removed</figcaption>
        </figure>
        <h2> Locate Component </h2>
        I Left the PCB to cool down to room temperature, once it was cool I
        connected the battery to the PCB.
        <br />
        Used a thermal camera and found a component heating up, This is with the
        tablet off and the screen disconnected.
        <figure>
          <img src={Img09} height={500} />

          <img src={Img10} height={500} />
          <figcaption>Hot Component</figcaption>
        </figure>
        <figure>
          <img src={Img11} height={500} />
          <figcaption>Problem Components (Image rotated)</figcaption>
        </figure>
        I looked for the part or any schematics for the tablet but could not
        find anything that looked safe to download. Found 1 schematic but it was
        too low res to be useful. <br />
        It looks like the part above it, the GPG94 is an RF power amplifier,
        this makes sense as its connected to the black antenna. I tried to
        figure out what that antenna is for, but to no avail. <br />
        Decided to remove the faulty component, even if it was WiFi I could live
        without it. <br />
        This took a lot of heat to remove, this was due to all the pads on the
        bottom. <br />I cleaned up the pads to make sure there was no shorts.
        <figure>
          <img src={Img12} height={500} />
          <figcaption>Chip Removed</figcaption>
        </figure>
        With the problem chip removed I plugged in the battery and checked for
        any hot spots with the thermal camera. <br />
        There was nothing so I plugged in all the connectors and the battery,
        then turned it on and checked the tablet. <br />
        It turned on fine and the WiFi/BT and GPS all worked, but the cell phone
        part did not.
        <br />
        This meant the chip was for the cellular antenna. This is great because
        I don't intended to use this as a phone anymore. <br />
        Next I charge up the tablet and test how well it holds charge.
        <h2> Final Testing and Cleanup</h2>
        This is the discharge curve recorded by the tablet. The line on the left
        is before the chip was replaced and the line on the right is after.<br />
        Unsure of the spikes on the right, but there is a clear difference in
        slope angle, so it looks like the drain is fixed.
        <figure>
          <img src={Img13} height={200} />
          <figcaption>PCB Assembly</figcaption>
        </figure>
        Have now charged it up to 100% and will test how long it takes to fully
        discharge. First test will be with the tablet on but screen off. Second
        test will be with the tablet fully powered off.
        <h2> Conclusions</h2>
        Looks like the battery drain has been fixed. Have lost the cell phone
        part but was not using it for that anyway. After 3 days it lost 10%,
        this is a significant improvement as it would have been completely
        drained before.
      </div>
    </>
  );
};

export const title = "Tablet Repair";
export const thumb = img;

export const priority = 10;
