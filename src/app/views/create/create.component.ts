import { Component } from '@angular/core';
import CBEsWeight from '../../models/cbes_weight.model';
import { ActivatedRoute, Router } from '@angular/router';
import CBEsTopic from '../../models/cbes_topic.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CBEsTopicService } from '../../domain/cbes_topic.service';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss'
})
export class CreateComponent {
 constructor(private route:ActivatedRoute, private router: Router, private cbesTopicService: CBEsTopicService) {}

  id:string|null = null
  topics:CBEsTopic = new CBEsTopic();
  allWeights:CBEsWeight[] = []
  // allWeights:CBEsWeight[] = [
  //   { id: 1, cbes_topic_id: 1, issue: 'A', header_cbes_weight: null,  weight: 10 },
  //   { id: 2, cbes_topic_id: 1, issue: 'B', header_cbes_weight: 1,  weight: 5 },
  //   { id: 3, cbes_topic_id: 1, issue: 'C', header_cbes_weight: 2,  weight: 15 },
  //   { id: 4, cbes_topic_id: 1, issue: 'D', header_cbes_weight: 2,  weight: 2 },
  //   // { id: 5, cbes_topic_id: 1, issue: 'E', header_cbes_weight: null,  weight: 2 },
  // ]

  newTopic:CBEsTopic = new CBEsTopic()
  // groupedWeights: { [key: string]: CBEsWeight[] } = {};


  // get all weight where ( weight.topic_id = topic.id & weight.is_delete = false)
  // if weight has no parent, put it in the 1st
  // if weight has a parent, put it in the 2nd
  // if weight's parent also has a parent, put it in the 3rd

  // sort beforehand

  // // remove weight
  // onRemove(id:number){

  // }

  addWeight () {
    console.log("ADD WEIGHT")
    // create weight
    let new_weight: CBEsWeight = new CBEsWeight()
    new_weight.InverseHeaderCbesWeight = []
    // push
    this.allWeights.push(new_weight);
  }

  removeWright(pos: number){
    // if (target.header_cbes_weight !null )
    this.allWeights.splice(pos, 1)
  }

  addChild(parent: CBEsWeight) {
    let new_weight: CBEsWeight = new CBEsWeight()
    parent.InverseHeaderCbesWeight.push(new_weight)
  }

  deleteChild(parent: CBEsWeight, pos: number) {
    parent.InverseHeaderCbesWeight.splice(pos, 1);
  }

  addSubChild(child: CBEsWeight) {
    child.InverseHeaderCbesWeight.push(new CBEsWeight());
  }

  deleteItem(list: CBEsWeight[], index: number) {
    list.splice(index, 1);
  }
  // save to db
  onCreateWeights () {
    // combine nessecary datas and sent all of them at once
    // send it via POST request
    // if succeed, then return

    this.newTopic.cbesWeights = this.allWeights
    console.log(this.newTopic)

    this.cbesTopicService.post(this.newTopic).subscribe(
      (result) => {
        // if succeed, then return
        console.log(result)
        this.router.navigate(['home'])
      }, (error) => {
        console.log(error)
      }
    )
  }


  // getDescendantIds(parentId: number): number[] {
  //   const result: number[] = [];

  //   const walk = (id: number) => {
  //     this.allWeights
  //       .filter(w => w.header_cbes_weight === id)
  //       .forEach(child => {
  //         result.push(child.id);
  //         walk(child.id);
  //       });
  //   };

  //   walk(parentId);
  //   return result;
  // }


  // deleteWeight(target: CBEsWeight) {
  //   if (target.id == null) return;

  //   const idsToDelete = new Set<number>([
  //     target.id,
  //     ...this.getDescendantIds(target.id)
  //   ]);

  //   this.allWeights = this.allWeights.filter(
  //     w => !idsToDelete.has(w.id)
  //   );
  // }


  // addChild(parent: CBEsWeight) {
  //   const newItem: CBEsWeight = {
  //     id: this.nextId(),
  //     cbes_topic_id: parent.cbes_topic_id,
  //     issue: '',
  //     header_cbes_weight: parent.id,
  //     weight: 0
  //   };

  //   const index = this.findInsertIndex(parent.id);
  //   this.allWeights.splice(index, 0, newItem);
  // }


  // findInsertIndex(parentId: number): number {
  //   const ids = this.getDescendantIds(parentId);
  //   const allIds = [parentId, ...ids];

  //   let lastIndex = -1;
  //   this.allWeights.forEach((w, i) => {
  //     if (allIds.includes(w.id)) {
  //       lastIndex = i;
  //     }
  //   });

  //   return lastIndex + 1;
  // }




  ngOnInit () {
    
    // get the data from the server
    // return data onto allWeights
    // this.allWeightsTree = this.buildTree(this.allWeights);
    // console.log(this.allWeightsTree)

    const id = this.route.snapshot.paramMap.get('id')
    if(id != null){
        this.id = id
    }

  }
}
