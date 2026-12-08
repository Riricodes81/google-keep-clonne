export function gridColumnCount(grid) {

  const template = window.getComputedStyle(grid).gridTemplateColumns;

  if (!template || template === "none") {

    return 1;

  }

  return template.split(" ").length;

}



export function clearDropMarkers() {

  const marked = document.querySelectorAll(

    ".drop-before, .drop-after, .drop-above, .drop-below, .drop-grid"

  );

  marked.forEach(function (el) {

    el.classList.remove("drop-before", "drop-after", "drop-above", "drop-below", "drop-grid");

  });

}



export function dropTargetFromPoint(dragState, x, y) {

  const previous = dragState.card.style.pointerEvents;

  dragState.card.style.pointerEvents = "none";

  const element = document.elementFromPoint(x, y);

  dragState.card.style.pointerEvents = previous;



  if (!element) {

    return null;

  }



  const card = element.closest(".note");

  if (card && card !== dragState.card) {

    const rect = card.getBoundingClientRect();

    const cols = gridColumnCount(card.parentElement);

    let before;

    let edge;

    if (cols <= 1) {

      before = y < rect.top + rect.height / 2;

      edge = before ? "drop-above" : "drop-below";

    } else {

      before = x < rect.left + rect.width / 2;

      edge = before ? "drop-before" : "drop-after";

    }

    return {

      card: card,

      before: before,

      edge: edge,

      pinned: card.parentElement.id === "pinnedGrid",

    };

  }



  const grid = element.closest(".notes-grid");

  if (grid && !grid.classList.contains("is-hidden")) {

    return { card: null, grid: grid, pinned: grid.id === "pinnedGrid" };

  }



  return null;

}



export function moveNoteInList(list, movingId, targetId, before, destPinned) {

  movingId = Number(movingId);

  const found = list.find(function (n) {

    return n.id === movingId;

  });

  if (!found) {

    return list;

  }



  const moving = { ...found, pinned: destPinned };

  const rest = list.filter(function (n) {

    return n.id !== movingId;

  });



  if (targetId == null) {

    if (moving.pinned) {

      let lastPinned = -1;

      rest.forEach(function (n, i) {

        if (n.pinned) {

          lastPinned = i;

        }

      });

      rest.splice(lastPinned + 1, 0, moving);

    } else {

      rest.push(moving);

    }

  } else {

    targetId = Number(targetId);

    const index = rest.findIndex(function (n) {

      return n.id === targetId;

    });

    if (index === -1) {

      rest.push(moving);

    } else {

      rest.splice(before ? index : index + 1, 0, moving);

    }

  }



  return rest;

}


