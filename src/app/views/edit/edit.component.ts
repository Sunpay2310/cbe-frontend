import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import CBEsWeight from '../../models/cbes_weight.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import CBEsTopic from '../../models/cbes_topic.model';
import { CBEsTopicService } from '../../domain/cbes_topic.service';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss'
})
export class EditComponent {
  constructor(private route:ActivatedRoute, private router: Router, private cbesTopicService: CBEsTopicService) {}

  id:string|null = null
  editTopic:CBEsTopic = new CBEsTopic();
  allWeights:CBEsWeight[] = []
  // allWeights:CBEsWeight[] = [
  //   { id: 1, cbes_topic_id: 1, issue: 'A', header_cbes_weight: null,  weight: 10 },
  //   { id: 2, cbes_topic_id: 1, issue: 'B', header_cbes_weight: 1,  weight: 5 },
  //   { id: 3, cbes_topic_id: 1, issue: 'C', header_cbes_weight: 2,  weight: 15 },
  //   { id: 4, cbes_topic_id: 1, issue: 'D', header_cbes_weight: 2,  weight: 2 },
  //   // { id: 5, cbes_topic_id: 1, issue: 'E', header_cbes_weight: null,  weight: 2 },
  // ]

  // get all weight where ( weight.topic_id = topic.id & weight.is_delete = false)
  // if weight has no parent, put it in the 1st
  // if weight has a parent, put it in the 2nd
  // if weight's parent also has a parent, put it in the 3rd

  // sort beforehand

  getParent(weight:CBEsWeight){
    let w = this.allWeights.find(i => i.id == weight.header_cbes_weight)
    return w ?? null
  }

  // onDisplay(weight:CBEsWeight, id:number|null){
    //   // console.log(weight.id+"/"+ weight.header_cbes_weight)
    //   // let parent = this.getParent(weight)
  //   // console.log(parent?.header_cbes_weight ?? null)
  //   // if (parent) {
    //   //   console.log(this.getParent(parent)?.header_cbes_weight)
    //   // }
  //   // console.log(this.getParent(id))
  //      // console.log(weight.header_cbes_weight+ "/" + this.allWeights.find(i => i.id = id)?.header_cbes_weight)
  //   // if (parent) {
  //   //   let id = parent.id != null ? parent.id : null
  //     return weight.header_cbes_weight == id
  // }


  // set position of weights to match the hierarchy
 
  // headers = [null,1,2]
  // onDisplay(weight: CBEsWeight, header: number | null) {
  //   return weight.header_cbes_weight === header;
  // }

  // add weights (may combine later)
  
    addWeight () {
      console.log("ADD WEIGHT")
      // create weight
      let new_weight: CBEsWeight = new CBEsWeight()
      new_weight.InverseHeaderCbesWeight = []
      // push
      this.allWeights.push(new_weight);
    }
    addChild(parent: CBEsWeight) {
      let new_weight: CBEsWeight = new CBEsWeight()
      parent.InverseHeaderCbesWeight.push(new_weight)
    }
    addSubChild(child: CBEsWeight) {
      child.InverseHeaderCbesWeight.push(new CBEsWeight());
    }
  
    // deleteItem(list: CBEsWeight[], index: number) {
    //   // list.map(l => {
    //   //   l.is_delete = true
    //   // })
    //   // list.splice(index, 1);
    // }
  deleteItem(list: CBEsWeight[], index: number) {
  const target = list[index];
  if (!target) return;

  this.markDeleted(target);
}

  markDeleted(item: CBEsWeight) {
    item.isDelete = true;

    if (item.InverseHeaderCbesWeight?.length) {
      item.InverseHeaderCbesWeight.forEach(child => {
        this.markDeleted(child);
      });
    }
  }
    // save to db
    onEditWeights () {
      // combine nessecary datas and sent all of them at once
      // send it via POST request
      // if succeed, then return
  
      this.editTopic.cbesWeights = this.allWeights
      console.log(this.editTopic)
  
      this.cbesTopicService.put(this.editTopic).subscribe(
        (result) => {
          // if succeed, then return
          console.log(result)
          this.router.navigate(['home']).then(() => {
            window.location.reload();
          });
        }, (error) => {
          console.log(error)
        }
      )
    }

  convertToTree(rawWeights: any[]): CBEsWeight[] {
    const map = new Map<number, CBEsWeight>();
    const roots: CBEsWeight[] = [];

    // 1. Normalize & map by id
    for (const w of rawWeights) {
      // change to object (key-value)
      map.set(w.id, {
        id: w.id,
        issue: w.issue,
        weight: w.weight,
        header_cbes_weight: w.headerCbesWeightId,
        InverseHeaderCbesWeight: [],
        cbes_topic_id: w.cbes_topic_id,
        isDelete: false,
        isLastDelete: false
      });
    }

    // 2. Build parent-child relationships
    for (const w of map.values()) {
      if (w.header_cbes_weight === null) {
        roots.push(w); // column 1
      } else {
        const parent = map.get(w.header_cbes_weight);
        if (parent) {
          parent.InverseHeaderCbesWeight.push(w); // column 2 / 3
        }
      }
    }

    return roots;
  }

    // buildTree(weights: any) {
    //   weights.forEach((w: any) => {
    //     let weight_obj = new CBEsWeight();
    //     weight_obj.header_cbes_weight = w.header_cbes_weight
    //     this.buildTree(weight_obj)
    //   });
    // }
  
  ngOnInit () {
    
    // get the data from the server
    // return data onto allWeights

    const id = this.route.snapshot.paramMap.get('id')
    if(id != null){
        this.id = id
        this.cbesTopicService.get(this.id).subscribe(
        (result) => {
          this.editTopic = result.data
          console.log(this.editTopic)
          this.allWeights = this.convertToTree(this.editTopic.cbesWeights)
          // this.convertToTree(this.allWeights)
          // console.log(this.allWeights)
        }
      )   
    }
    

  }
}
