import useLobbyStore from "@/stores/lobbyStore";
import { type WebsocketResponse } from "@/types/game/game";

// Lobby에서 WS 수신
// /topic/lobby
export function onLobby(response: WebsocketResponse) {
  console.log("Lobby Msg: ", response.eventType);

  const payload = response.payload;
  const { getRoomList, updateRoom, deleteRoom, createRoom } =
    useLobbyStore.getState();

  switch (response.eventType) {
    // 방 목록 전체 수신
    case "ROOM_LIST": {
      const rooms = payload.rooms ?? [];
      const mapedRoomList = rooms.map((room: any) => ({
        roomId: room.roomId,
        title: room.problem.title,
        currentPlayers: room.currentPlayers,
        maxPlayers: room.maxPlayers,
        gameState: room.state,
        problemType: room.problem.source,
        genres: room.problem.genres,
        difficulty: room.problem.difficulty,
        timeLimit: room.timeLimit,
        hostName:
          room.players.find((player: any) => player.userId === payload.hostId)
            ?.name ?? "",
      }));
      getRoomList(mapedRoomList);
      break;
    }

    // 방 업데이트 (참가자 수 변경, 상태 변경 등)
    case "ROOM_UPDATED": {
      console.log("방 정보 업데이트:", payload);
      if (payload.roomId) {
        const updatedRoom = {
          roomId: payload.roomId,
          title: payload.problem.title,
          currentPlayers: payload.currentPlayers,
          maxPlayers: payload.maxPlayers,
          gameState: payload.state,
          problemType: payload.problem.source,
          genres: payload.problem.genres,
          difficulty: payload.problem.difficulty,
          timeLimit: payload.timeLimit,
          hostName:
            payload.players.find(
              (player: any) => player.userId === payload.hostId
            )?.name ?? "",
        };
        updateRoom(payload.roomId, updatedRoom);
      }
      break;
    }

    // 새 방 생성됨
    case "ROOM_CREATED": {
      console.log("새 방 생성됨:", payload);
      if (payload.roomId) {
        createRoom({
          roomId: payload.roomId,
          title: payload.problem.title,
          currentPlayers: payload.currentPlayers,
          maxPlayers: payload.maxPlayers,
          gameState: payload.state,
          problemType: payload.problem.source,
          genres: payload.problem.genres,
          difficulty: payload.problem.difficulty,
          timeLimit: payload.timeLimit,
          hostName:
            payload.player.find(
              (player: any) => player.userId === payload.hostId
            )?.name ?? "",
        });
      }
      break;
    }

    // 방 삭제됨
    case "ROOM_DELETED": {
      console.log("방 삭제됨:", payload);
      if (payload.roomId) {
        deleteRoom(payload.roomId);
      }
      break;
    }

    // 방 상태 변경 (게임 시작/종료 등)
    case "ROOM_STATUS_CHANGED": {
      console.log("방 상태 변경됨:", payload);
      if (payload.roomId && payload.currentPlayers !== undefined) {
        updateRoom(payload.roomId, payload.currentPlayers);
      }
      break;
    }
  }
}
