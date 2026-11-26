CREATE TABLE imagen (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  clave TEXT NOT NULL UNIQUE,
  mime TEXT NOT NULL,
  alt TEXT NOT NULL DEFAULT '',
  creado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categoria (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  descripcion TEXT NOT NULL DEFAULT '',
  imagen_id INTEGER REFERENCES imagen(id) ON DELETE SET NULL,
  fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE producto (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  categoria_id INTEGER NOT NULL REFERENCES categoria(id) ON DELETE RESTRICT,
  titulo TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  descripcion TEXT NOT NULL DEFAULT '',
  precio INTEGER CHECK (precio IS NULL OR precio >= 0),
  estado TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN ('borrador','publicado','agotado')),
  fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE noticia (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  descripcion TEXT NOT NULL DEFAULT '',
  estado TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN ('borrador','publicado')),
  fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE imagen_producto (
  producto_id INTEGER NOT NULL REFERENCES producto(id) ON DELETE CASCADE,
  imagen_id INTEGER NOT NULL REFERENCES imagen(id) ON DELETE CASCADE,
  orden INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (producto_id, imagen_id)
);

CREATE TABLE imagen_noticia (
  noticia_id INTEGER NOT NULL REFERENCES noticia(id) ON DELETE CASCADE,
  imagen_id INTEGER NOT NULL REFERENCES imagen(id) ON DELETE CASCADE,
  orden INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (noticia_id, imagen_id)
);

CREATE INDEX idx_producto_categoria ON producto(categoria_id, estado);
CREATE INDEX idx_noticia_feed ON noticia(estado, fecha DESC);
