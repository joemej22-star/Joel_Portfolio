// Edit this list to change what each project says.
(function () {
  const groups = [
    ["Apps", ["League-Coach", "Connect", "ecommerce"]]
  ];

  const P = {
    "League-Coach": {
      c: "#8a6d1d",
      art: "target",
      tag: "Post-match AI review for League of Legends",
      text: [
        "A Windows desktop app that records your own match stats and, after the game, asks an AI model for a review. A companion web app keeps your progress, notes and reviews.",
        "No live advice, no overlay and no AI requests while a match is running."
      ],
      chips: [
        "Electron",
        "React 19",
        "Express",
        "MongoDB",
        "Vite",
        "Groq API",
        "Render"
      ],
      deep: {
        title: "Follow one match",
        steps: [
          [
            "Record",
            "Reads the local Live Client Data API and samples your own stats every 30 seconds."
          ],
          [
            "Remind",
            "Shows plain reminders from fixed thresholds, such as unspent gold or repeated deaths."
          ],
          [
            "Review",
            "After the match, sends your numbers, notes and chosen focus for an AI review."
          ],
          [
            "Track",
            "Tables CS at 10 and 15 minutes, deaths, vision and win/loss across saved matches."
          ],
          [
            "Sync",
            "Uploads matches to the web app when you turn sync on."
          ]
        ],
        facts: [
          ["121 tests", "all passing on the current code"],
          ["API key", "stored encrypted with Electron safeStorage"],
          ["Languages", "reviews in 8 languages"],
          ["Backups", "one JSON file, validated on restore"]
        ]
      }
    },

    Connect: {
      c: "#d6336c",
      art: "graph",
      tag: "A social network with real-time chat",
      text: [
        "A full-stack social app: a feed with image posts, stories, discovering people, following and connection requests, profiles and direct messages."
      ],
      chips: [
        "React 19",
        "Redux Toolkit",
        "React Router",
        "Tailwind CSS",
        "Express 5",
        "MongoDB",
        "Clerk",
        "ImageKit",
        "Inngest",
        "Nodemailer"
      ],
      deep: {
        title: "Follow one message",
        steps: [
          [
            "Send",
            "The chat box posts text or an image with a Clerk session."
          ],
          [
            "Upload",
            "Images go to ImageKit, which serves a resized WebP copy."
          ],
          [
            "Save",
            "The message is stored in MongoDB through Mongoose."
          ],
          [
            "Deliver",
            "Server-sent events push it to the recipient without a refresh."
          ],
          [
            "Notify",
            "Elsewhere in the app a toast appears; inside the chat it joins the thread."
          ]
        ],
        facts: [
          ["Stories", "set to delete themselves after 24 hours"],
          ["Background jobs", "Inngest syncs users and schedules email"],
          ["Sign-in", "handled by Clerk"]
        ]
      }
    },

    ecommerce: {
      c: "#c2570c",
      art: "parcel",
      tag: "A mobile shopping app",
      text: [
        "An Expo and React Native store with a customer side and an admin side, backed by an Express and MongoDB server.",
        "In progress: the screens run on sample data while the API is being built."
      ],
      chips: [
        "React Native",
        "Expo Router",
        "TypeScript",
        "NativeWind",
        "Clerk",
        "Express 5",
        "MongoDB"
      ],
      deep: {
        title: "What is in the app",
        steps: [
          ["Browse", "Home, shop and product detail screens."],
          ["Save", "Favorites and a cart with sizes and quantities."],
          ["Order", "Checkout, saved addresses and order history."],
          [
            "Manage",
            "Admin screens to add and edit products and view orders."
          ],
          [
            "Accounts",
            "Sign-in and sign-up with Clerk, plus a handler that syncs users to MongoDB."
          ]
        ],
        facts: []
      }
    }
  };

  const $ = (tag, className, text) => {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text) {
      element.textContent = text;
    }

    return element;
  };

  const jump = (id) => (event) => {
    event.preventDefault();
    document.getElementById(id).scrollIntoView();
  };

  const root = document.getElementById("projects");
  const idx = document.getElementById("index");
  const views = [];

  groups.forEach(([groupName, names]) => {
    const col = $("div");

    col.append($("b", "", groupName));
    idx.append(col);

    root.append($("h3", "group", groupName));

    const container = $("div");
    root.append(container);

    names.forEach((name) => {
      const project = P[name];
      const id = "p-" + name;

      const navigationLink = $("a", "", name);

      navigationLink.href = "#" + id;
      navigationLink.onclick = jump(id);

      col.append(navigationLink);

      const article = $("article", "proj");

      article.id = id;
      article.style.setProperty("--c", project.c);

      const visual = $("div", "art");
      const canvas = document.createElement("canvas");

      canvas.tabIndex = 0;
      canvas.setAttribute("role", "img");
      canvas.setAttribute(
        "aria-label",
        "Rotatable 3D model for " + name
      );

      visual.append(
        canvas,
        $("span", "", "Drag to rotate")
      );

      const content = $("div");

      content.append(
        $("h3", "", name),
        $("p", "tag", project.tag)
      );

      project.text.forEach((description) => {
        content.append($("p", "", description));
      });

      const chips = $("div", "chips");

      project.chips
        .concat(project.note || [])
        .forEach((technology) => {
          chips.append($("i", "", technology));
        });

      content.append(chips);

      const githubLink = $("a", "btn", "View on GitHub");

      githubLink.href =
        "https://github.com/joemej22-star/" + name;

      content.append(githubLink);

      article.append(visual, content);
      container.append(article);

      views.push({
        cv: canvas,
        p: project
      });

      if (project.deep) {
        container.append(deep(project.deep));
      }
    });
  });

  function deep(details) {
    const wrapper = $("div", "deep");
    const flow = $("div", "flow");
    const output = $("p", "flowtext");

    output.setAttribute("aria-live", "polite");

    wrapper.append(
      $("h4", "", details.title),
      flow,
      output
    );

    const buttons = details.steps.map(
      ([name, description]) => {
        const button = $("button", "", name);

        button.type = "button";

        button.onclick = () => {
          buttons.forEach((otherButton) => {
            otherButton.setAttribute(
              "aria-pressed",
              otherButton === button
            );
          });

          output.textContent = description;
        };

        flow.append(button);

        return button;
      }
    );

    buttons[0].click();

    if (details.facts.length) {
      const table = $("table");

      details.facts.forEach(([key, value]) => {
        const row = table.insertRow();

        row.insertCell().textContent = key;
        row.insertCell().textContent = value;
      });

      wrapper.append(table);
    }

    return wrapper;
  }

  if (!window.THREE) {
    return;
  }

  const T = THREE;

  const gl = new T.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  gl.setPixelRatio(1);

  const mat = (color) => {
    return new T.MeshStandardMaterial({
      color,
      roughness: 0.45,
      metalness: 0.15
    });
  };

  const add = (
    group,
    geometry,
    color,
    x = 0,
    y = 0,
    z = 0
  ) => {
    const mesh = new T.Mesh(
      geometry,
      mat(color)
    );

    mesh.position.set(x, y, z);
    group.add(mesh);

    return mesh;
  };

  const box = (width, height, depth) => {
    return new T.BoxGeometry(
      width,
      height,
      depth
    );
  };

  const rod = (group, a, b, color) => {
    const direction = b.clone().sub(a);

    const mesh = add(
      group,
      new T.CylinderGeometry(
        0.05,
        0.05,
        direction.length(),
        8
      ),
      color
    );

    mesh.position
      .copy(a)
      .addScaledVector(direction, 0.5);

    mesh.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      direction.normalize()
    );
  };

  const make = {
    parcel(group, color) {
      add(
        group,
        box(2.2, 1.7, 1.8),
        "#c99a62"
      );

      add(
        group,
        box(0.35, 1.72, 1.82),
        color
      );

      add(
        group,
        box(2.22, 0.35, 1.82),
        color,
        0,
        0.4
      );

      add(
        group,
        box(1, 0.7, 1),
        "#d9b183",
        1.4,
        -0.5,
        1.1
      ).rotation.y = 0.4;

      add(
        group,
        new T.TorusGeometry(
          0.35,
          0.1,
          10,
          30
        ),
        color,
        0,
        1.15
      );
    },

    graph(group, color) {
      const nodes = [
        [0, 0, 0],
        [1.5, 0.7, 0.3],
        [-1.4, 0.9, -0.4],
        [-1, -1, 0.6],
        [1.1, -1, -0.6],
        [0, 1.5, 0.5]
      ].map((position) => {
        return new T.Vector3(...position);
      });

      nodes.forEach((position, index) => {
        add(
          group,
          new T.SphereGeometry(
            index ? 0.25 : 0.45,
            24,
            18
          ),
          index ? "#f4f6fb" : color,
          position.x,
          position.y,
          position.z
        );
      });

      nodes.slice(1).forEach((position) => {
        rod(group, nodes[0], position, color);
      });

      rod(group, nodes[2], nodes[5], color);
      rod(group, nodes[1], nodes[4], color);
    },

    target(group, color) {
      [1.4, 1, 0.6].forEach((radius, index) => {
        add(
          group,
          new T.TorusGeometry(
            radius,
            0.12,
            14,
            60
          ),
          index % 2 ? "#f4f6fb" : color
        );
      });

      add(
        group,
        new T.OctahedronGeometry(0.34),
        "#4cc79a"
      );

      const end = new T.Vector3(
        1.5,
        1.3,
        1
      );

      const origin = new T.Vector3(
        0.2,
        0.2,
        0.15
      );

      rod(
        group,
        origin,
        end,
        "#2b3448"
      );
    }
  };

  const still = matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const view = views.find(
        (item) => item.cv === entry.target
      );

      view.on = entry.isIntersecting;
      view.dirty = true;
    });
  });

  views.forEach((view) => {
    view.s = new T.Scene();
    view.g = new T.Group();

    view.s.add(view.g);

    make[view.p.art](
      view.g,
      view.p.c
    );

    view.s.add(
      new T.HemisphereLight(
        0xffffff,
        0x334466,
        0.9
      )
    );

    const light = new T.DirectionalLight(
      0xffffff,
      0.8
    );

    light.position.set(3, 5, 4);
    view.s.add(light);

    view.cam = new T.PerspectiveCamera(
      35,
      1,
      0.1,
      50
    );

    view.cam.position.set(
      0,
      1.6,
      7
    );

    view.cam.lookAt(0, 0, 0);

    view.ry = -0.5;
    view.rx = 0;

    view.ctx = view.cv.getContext("2d");

    let dragPosition = null;

    view.cv.onpointerdown = (event) => {
      dragPosition = [
        event.clientX,
        event.clientY
      ];

      view.cv.setPointerCapture(
        event.pointerId
      );
    };

    view.cv.onpointermove = (event) => {
      if (!dragPosition) {
        return;
      }

      view.ry +=
        (event.clientX - dragPosition[0]) *
        0.01;

      view.rx = Math.max(
        -0.7,
        Math.min(
          0.7,
          view.rx +
            (event.clientY - dragPosition[1]) *
              0.008
        )
      );

      dragPosition = [
        event.clientX,
        event.clientY
      ];

      view.dirty = true;
    };

    view.cv.onpointerup =
      view.cv.onpointercancel =
        () => {
          dragPosition = null;
        };

    view.cv.onkeydown = (event) => {
      const rotation = {
        ArrowLeft: -0.2,
        ArrowRight: 0.2
      }[event.key];

      if (rotation) {
        event.preventDefault();

        view.ry += rotation;
        view.dirty = true;
      }
    };

    view.drag = () => dragPosition;

    io.observe(view.cv);
  });

  (function loop() {
    requestAnimationFrame(loop);

    views.forEach((view) => {
      if (!view.on || (still && !view.dirty)) {
        return;
      }

      const width = view.cv.clientWidth;
      const height = view.cv.clientHeight;

      const ratio = Math.min(
        devicePixelRatio,
        1.5
      );

      const renderWidth = Math.round(
        width * ratio
      );

      const renderHeight = Math.round(
        height * ratio
      );

      if (!renderWidth || !renderHeight) {
        return;
      }

      if (
        view.cv.width !== renderWidth ||
        view.cv.height !== renderHeight
      ) {
        view.cv.width = renderWidth;
        view.cv.height = renderHeight;
      }

      if (!still && !view.drag()) {
        view.ry += 0.004;
      }

      view.g.rotation.set(
        view.rx,
        view.ry,
        0
      );

      view.cam.aspect = width / height;

      view.cam.updateProjectionMatrix();

      gl.setSize(
        renderWidth,
        renderHeight,
        false
      );

      gl.render(
        view.s,
        view.cam
      );

      view.ctx.clearRect(
        0,
        0,
        renderWidth,
        renderHeight
      );

      view.ctx.drawImage(
        gl.domElement,
        0,
        0
      );

      view.dirty = false;
    });
  })();
})();