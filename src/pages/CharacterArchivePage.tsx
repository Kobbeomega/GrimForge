import {
  useMemo,
  useState,
} from "react";

import { GrimButton } from "../components/ui/GrimButton";
import { PaperPage } from "../components/ui/PaperPage";

import { useCharacters } from "../hooks/useCharacters";

import { CharacterArchiveList } from "../modules/archives/components/CharacterArchiveList";
import { CharacterArchiveToolbar } from "../modules/archives/components/CharacterArchiveToolbar";

import type {
  CharacterArchiveEntry,
  CharacterStatus,
} from "../modules/archives/types";

interface CharacterArchivePageProps {
  onCreateRequest?: () => void;

  onOpenCharacter?: (
    characterId: string,
  ) => void;

  onEditCharacter?: (
    characterId: string,
  ) => void;
}

export function CharacterArchivePage({
  onCreateRequest,
  onOpenCharacter,
  onEditCharacter,
}: CharacterArchivePageProps) {
  const {
    characters,
    deleteCharacter,
  } = useCharacters();

  const [
    selectedCharacterId,
    setSelectedCharacterId,
  ] = useState<string | undefined>(
    characters[0]?.id,
  );

  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState<
    CharacterStatus | "all"
  >("all");

  const filteredCharacters = useMemo(
    () => {
      const normalizedSearchTerm =
        searchTerm
          .trim()
          .toLocaleLowerCase("de");

      return characters.filter(
        (character) => {
          const matchesStatus =
            statusFilter === "all" ||
            character.status ===
              statusFilter;

          if (!matchesStatus) {
            return false;
          }

          if (
            !normalizedSearchTerm
          ) {
            return true;
          }

          const searchableContent = [
            character.name,
            character.fileNumber,
            character.ancestry,
            character.className,
            character.subclass ?? "",
            character.transformation ??
              "",
            character.summary,
          ]
            .join(" ")
            .toLocaleLowerCase("de");

          return searchableContent.includes(
            normalizedSearchTerm,
          );
        },
      );
    },
    [
      characters,
      searchTerm,
      statusFilter,
    ],
  );

  function handleCreateCharacter() {
    onCreateRequest?.();
  }

  function handleOpenCharacter(
    characterId: string,
  ) {
    setSelectedCharacterId(
      characterId,
    );

    onOpenCharacter?.(
      characterId,
    );
  }

  function handleEditCharacter(
    characterId: string,
  ) {
    setSelectedCharacterId(
      characterId,
    );

    onEditCharacter?.(
      characterId,
    );
  }

  function handleDeleteCharacter(
    characterId: string,
  ) {
    const character =
      findCharacter(
        characters,
        characterId,
      );

    if (!character) {
      return;
    }

    const confirmed =
      window.confirm(
        `Soll die Akte „${character.name}“ wirklich gelöscht werden?`,
      );

    if (!confirmed) {
      return;
    }

    deleteCharacter(characterId);

    if (
      selectedCharacterId ===
      characterId
    ) {
      setSelectedCharacterId(
        undefined,
      );
    }
  }

  return (
    <PaperPage>
      <header className="archive-masthead">
        <div className="archive-masthead__content">
          <h1>Charakterarchiv</h1>
          <p>Deine Figuren, ihre Ausrüstung und ihre Chronik.</p>
          <GrimButton type="button" onClick={handleCreateCharacter}>
            Neue Akte anlegen
          </GrimButton>
        </div>
      </header>

      <p className="archive-storage-note">Akten bleiben in diesem Browser. JSON-Exporte findest du unter Datensicherung.</p>

      <CharacterArchiveToolbar
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        onSearchChange={
          setSearchTerm
        }
        onStatusFilterChange={
          setStatusFilter
        }
      />

      <div className="character-archive-results">
        <span>
          {filteredCharacters.length}{" "}
          {filteredCharacters.length ===
          1
            ? "Akte"
            : "Akten"}
        </span>

        {(searchTerm ||
          statusFilter !==
            "all") && (
          <button
            type="button"
            className="character-archive-results__reset"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("all");
            }}
          >
            Filter zurücksetzen
          </button>
        )}
      </div>

      <CharacterArchiveList
        characters={
          filteredCharacters
        }
        selectedCharacterId={
          selectedCharacterId
        }
        actions={{
          onOpen:
            handleOpenCharacter,
          onEdit:
            handleEditCharacter,
          onDelete:
            handleDeleteCharacter,
        }}
      />
    </PaperPage>
  );
}

function findCharacter(
  characters:
    CharacterArchiveEntry[],
  characterId: string,
):
  | CharacterArchiveEntry
  | undefined {
  return characters.find(
    (character) =>
      character.id ===
      characterId,
  );
}
