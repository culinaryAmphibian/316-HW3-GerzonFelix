import { jsTPS_Transaction } from "jstps"
import { GlobalStoreActionType } from "../store";

/**
 * UpdateList_Transaction
 * 
 * This class represents a transaction that updates a playlist.
 * It will be managed by the transaction stack.
 * 
 * @author McKilla Gorilla
 * @author Felix Gerzon
 */
export default class UpdateList_Transaction extends jsTPS_Transaction {
	constructor(initApp, initIndex, initOldListData, initNewListData, type, reducerPayload, reversePayload) {
		super();
		this.store = initApp;
		this.index = initIndex;
		this.oldListData = initOldListData;
		this.newListData = initNewListData;
		this.type = type;
		this.reducerPayload = reducerPayload;
		this.reversePayload = reversePayload;
		let reverseTypes = {};
		reverseTypes[GlobalStoreActionType.CREATE_NEW_LIST] = GlobalStoreActionType.DELETE_LIST;
		reverseTypes[GlobalStoreActionType.DELETE_LIST] = GlobalStoreActionType.CREATE_NEW_LIST;
		reverseTypes[GlobalStoreActionType.REMOVE_SONG] = GlobalStoreActionType.CREATE_SONG;
		reverseTypes[GlobalStoreActionType.CREATE_SONG] = GlobalStoreActionType.REMOVE_SONG;
		this.reverseType = reverseTypes[type] ? reverseTypes[type] : type;
	}

	executeDo() {
		this.store.updateList(this.index, this.newListData, this.type, this.reducerPayload);
	}
	
	executeUndo() {
		this.store.updateList(this.index, this.oldListData, this.reverseType, this.reversePayload);
	}
}