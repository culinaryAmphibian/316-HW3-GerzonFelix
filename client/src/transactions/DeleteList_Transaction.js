import { jsTPS_Transaction } from "jstps"

/**
 * DeleteList_Transaction
 * 
 * This class represents a transaction that deletes a list.
 * It will be managed by the transaction stack.
 * 
 * @author McKilla Gorilla
 * @author Felix Gerzon
 */
export default class DeleteList_Transaction extends jsTPS_Transaction {
	constructor(initStore, initData) {
		super();
		this.store = initStore;
		this.data = initData;
	}

	executeDo() {
		this.store.deleteList(this.store.listIdMarkedForDeletion);
	}
	
	async executeUndo() {
		await this.store.createNewList();
		let listIdx = this.store.idNamePairs.find(p => p._id === this.store.currentList.id);
		let copy = this.store.idNamePairs;
		copy[listIdx].name = this.data.name;
		this.store.updateList(listIdx, this.data, null, null);
	}
}