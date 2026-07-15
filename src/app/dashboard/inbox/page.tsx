"use client";
import React, { useMemo, useState } from "react";
import { useInbox } from "../../../hooks/useInbox";
import InboxSearchAndFilters from "../../components/inbox/InboxSearchAndFilters";
import InboxCreateForm from "../../components/inbox/InboxCreateForm";
import InboxItemCard from "../../components/inbox/InboxItemCard";
import InboxPreviewPanel from "../../components/inbox/InboxPreviewPanel";
import ProcessModal from "../../components/inbox/ProcessModal";
import { transferItem } from "../../../utils/storage";
import { useToast } from "../../../hooks/useToast";
import { WorkspaceType } from "../../../types/shared";
import { Inbox, Search } from "lucide-react";

export default function InboxPage() {
  const {
    items,
    filteredItems,
    selectedItem,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createItem,
    updateItem,
    deleteItem,
    togglePin,
    toggleFavorite,
    toggleArchive
  } = useInbox();

  const [isProcessOpen, setIsProcessOpen] = useState(false);
  const { addToast } = useToast();

  // Compute counts dynamically for filter list tags
  const itemsCount = useMemo(() => {
    return {
      all: items.filter((item) => !item.archived).length,
      pinned: items.filter((item) => item.pinned && !item.archived).length,
      favorites: items.filter((item) => item.favorite && !item.archived).length,
      archived: items.filter((item) => item.archived).length
    };
  }, [items]);

  const handleProcess = (targetWorkspace: WorkspaceType) => {
    if (!selectedId || !selectedItem) return;
    const success = transferItem(selectedId, "Inbox", targetWorkspace);
    if (success) {
      addToast(`Processed "${selectedItem.title || "Capture"}" to ${targetWorkspace}`, "success");
      deleteItem(selectedId);
    } else {
      addToast("Failed to process item.", "error");
    }
  };

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/10">
            <Inbox className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Brain Inbox</h1>
            <p className="text-xs text-zinc-550">Universal capture point. Track reference logs, sparks, and drafts.</p>
          </div>
        </div>
      </div>

      {/* Workspace Grid Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column - Filters and Search */}
        <div className="lg:col-span-3 flex flex-col h-full bg-zinc-950/40 rounded-2xl border border-zinc-900/60 p-4 overflow-y-auto">
          <InboxSearchAndFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filter={filter}
            setFilter={setFilter}
            sort={sort}
            setSort={setSort}
            itemsCount={itemsCount}
          />
        </div>

        {/* Center Column - Creation Form and Items List */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          
          {/* Create Form */}
          <div className="shrink-0">
            <InboxCreateForm onCreate={createItem} />
          </div>

          {/* List Section */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              /* Loading Skeletons */
              <div className="space-y-3 animate-pulse">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="h-4 w-1/3 bg-zinc-800 rounded" />
                      <div className="h-3 w-8 bg-zinc-800 rounded" />
                    </div>
                    <div className="h-3 w-3/4 bg-zinc-800 rounded" />
                    <div className="h-2 w-12 bg-zinc-805 rounded" />
                  </div>
                ))}
              </div>
            ) : filteredItems.length > 0 ? (
              /* Items list */
              <div className="space-y-3 pb-6">
                {filteredItems.map((item) => (
                  <InboxItemCard
                    key={item.id}
                    item={item}
                    isSelected={item.id === selectedId}
                    onSelect={() => setSelectedId(item.id)}
                    onTogglePin={(e) => {
                      e.stopPropagation();
                      togglePin(item.id);
                    }}
                    onToggleFavorite={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item.id);
                    }}
                  />
                ))}
              </div>
            ) : (
              /* Empty state details */
              <div className="flex flex-col items-center justify-center border border-dashed border-zinc-800 bg-zinc-900/5 rounded-2xl py-12 px-6 text-center select-none">
                {searchQuery.trim() ? (
                  <>
                    <Search className="h-7 w-7 text-zinc-600 mb-2" />
                    <h4 className="text-xs font-semibold text-zinc-400">No matching captures</h4>
                    <p className="mt-1 text-[11px] text-zinc-550 max-w-xs leading-relaxed">
                      No inbox items matched your query "{searchQuery}". Try modifying your filters or search keywords.
                    </p>
                  </>
                ) : (
                  <>
                    <Inbox className="h-7 w-7 text-zinc-600 mb-2" />
                    <h4 className="text-xs font-semibold text-zinc-400">
                      {filter === "all"
                        ? "Inbox is empty"
                        : filter === "pinned"
                        ? "No pinned items"
                        : filter === "favorites"
                        ? "No favorite items"
                        : "Archive is empty"}
                    </h4>
                    <p className="mt-1 text-[11px] text-zinc-550 max-w-xs leading-relaxed">
                      {filter === "all"
                        ? "Capture your first raw spark, URL bookmark, or text draft using the entry form above."
                        : filter === "pinned"
                        ? "Items you pin will float to the top of your list for quick navigation."
                        : filter === "favorites"
                        ? "Mark items as favorite to highlight important references or outlines."
                        : "Items you archive will sit here. Restoring will move them back to the active inbox."}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Selected Preview Panel */}
        <div className="lg:col-span-4 h-full min-h-0">
          <InboxPreviewPanel
            item={selectedItem}
            onUpdate={updateItem}
            onDelete={deleteItem}
            onTogglePin={togglePin}
            onToggleFavorite={toggleFavorite}
            onToggleArchive={toggleArchive}
            onProcess={() => setIsProcessOpen(true)}
          />
        </div>

      </div>

      {/* Migration Choice Modal */}
      {selectedItem && (
        <ProcessModal
          isOpen={isProcessOpen}
          onClose={() => setIsProcessOpen(false)}
          itemTitle={selectedItem.title}
          onProcess={handleProcess}
        />
      )}
    </div>
  );
}
