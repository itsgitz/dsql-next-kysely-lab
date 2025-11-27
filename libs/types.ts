import {
  ColumnType,
  Generated,
  Insertable,
  Selectable,
  Updateable,
} from "kysely";

export interface Database {
  migrations: Migrations;
  authors: AuthorsTable;
  posts: PostsTable;
}

export interface Migrations {
  name: string;
  executed_at: ColumnType<Date, string | undefined, never>;
}

export type Migration = Selectable<Migrations>;
export type NewMigration = Insertable<Migrations>;
export type MigrationUpdate = Updateable<Migrations>;

export interface AuthorsTable {
  id: Generated<string>;
  name: string;
  created: ColumnType<Date, string | undefined, never>;
  updated: ColumnType<Date, string | undefined, never>;
}

export type Author = Selectable<AuthorsTable>;
export type NewAuthor = Insertable<AuthorsTable>;
export type AuthorUpdate = Updateable<AuthorsTable>;

export interface PostsTable {
  id: Generated<string>;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  author_id: string | null;
  published: ColumnType<Date, string | undefined, never>;
  updated: ColumnType<Date, string | undefined, never>;
}

export type Post = Selectable<PostsTable>;
export type NewPost = Insertable<PostsTable>;
export type PostUpdate = Updateable<PostsTable>;
