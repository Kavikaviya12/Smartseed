import React from "react";
import { Link } from "react-router-dom";
import "./Media.css";

export default function Media() {
  return (
    <div className="media-page">
      {/* Back button */}
      <Link to="/html" className="media-btn">
        ⬅ Back to Home
      </Link>

      <h1>HTML Media</h1>

      <div className="media-grid">
        <div className="media-box">
          <p>
            <b>HTML Media Elements</b> allow us to embed images, audio, video,
            and external content directly inside web pages. They make websites
            more interactive and engaging.
          </p>

          {/* Images */}
          <h2>1. Images (&lt;img&gt;)</h2>
          <p>
            The <code>&lt;img&gt;</code> tag is used to embed images in a web
            page.
          </p>
          <pre>
{`<img src="cat.jpg" alt="Cute Cat" width="300" height="200" />`}
          </pre>
          <ul>
            <li><b>src</b> → Path of image file</li>
            <li><b>alt</b> → Alternative text if image fails to load</li>
            <li><b>width / height</b> → Control size</li>
          </ul>

          {/* Audio */}
          <h2>2. Audio (&lt;audio&gt;)</h2>
          <p>
            The <code>&lt;audio&gt;</code> tag is used to play sound/music in a
            page.
          </p>
          <pre>
{`<audio controls>
  <source src="song.mp3" type="audio/mpeg" />
  <source src="song.ogg" type="audio/ogg" />
  Your browser does not support the audio tag.
</audio>`}
          </pre>
          <ul>
            <li><b>controls</b> → Adds play, pause, volume buttons</li>
            <li><b>autoplay</b> → Starts playing automatically</li>
            <li><b>loop</b> → Plays repeatedly</li>
            <li><b>muted</b> → Starts muted</li>
          </ul>

          {/* Video */}
          <h2>3. Video (&lt;video&gt;)</h2>
          <p>
            The <code>&lt;video&gt;</code> tag is used to embed videos.
          </p>
          <pre>
{`<video width="400" controls>
  <source src="movie.mp4" type="video/mp4" />
  <source src="movie.ogg" type="video/ogg" />
  Your browser does not support the video tag.
</video>`}
          </pre>
          <ul>
            <li><b>controls</b> → Play, pause, volume</li>
            <li><b>poster</b> → Thumbnail image before video starts</li>
            <li><b>autoplay, loop, muted</b></li>
          </ul>

          {/* iframe */}
          <h2>4. Iframes (&lt;iframe&gt;)</h2>
          <p>
            The <code>&lt;iframe&gt;</code> tag is used to embed another website
            (like YouTube, Google Maps).
          </p>
          <pre>
{`<iframe width="560" height="315"
  src="https://www.youtube.com/embed/tgbNymZ7vqY"
  frameborder="0" allowfullscreen>
</iframe>`}
          </pre>

          {/* Track */}
          <h2>5. Subtitles with &lt;track&gt;</h2>
          <p>
            You can add captions or subtitles to videos using{" "}
            <code>&lt;track&gt;</code>.
          </p>
          <pre>
{`<video controls>
  <source src="movie.mp4" type="video/mp4" />
  <track src="subtitles_en.vtt" kind="subtitles" srclang="en" label="English" />
</video>`}
          </pre>

          {/* Summary */}
          <h2>Advantages of Media</h2>
          <ul>
            <li>Enhances user engagement</li>
            <li>Makes content interactive</li>
            <li>Supports multiple file formats</li>
            <li>Improves learning and presentations</li>
          </ul>

          <h2>Disadvantages</h2>
          <ul>
            <li>Large files may slow down website</li>
            <li>Different browsers support different formats</li>
            <li>Autoplay may irritate users</li>
          </ul>

          <h2>Real-life Examples</h2>
          <ul>
            <li>Online courses (videos + subtitles)</li>
            <li>Music streaming sites (audio player)</li>
            <li>YouTube embeds with iframes</li>
            <li>Product galleries (images)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}