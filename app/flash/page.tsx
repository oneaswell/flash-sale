import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export default function Home() {
  return (
    <div>
      <main className="flex justify-center items-center h-screen  p-2">
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-full w-full"
        >
          {/*左侧卡片*/}
          <ResizablePanel defaultSize={66} minSize={80}>

            <section className="h-full border border-gray-300  p-4 rounded-xl">
              {/* 在这里放置左侧内容 */}
              <div>
                <section className="h-full w-auto  rounded-xl  items-center space-y-2">
                  {/*阅读区域*/}
                  <div className="h-28 w-auto border border-gray-300 rounded-xl">
                    1
                  </div>

                  <div className="h-full w-auto border border-gray-300 rounded-xl">
                    2
                  </div>

                  <div className="h-full w-auto border border-gray-300 rounded-xl">
                    3
                  </div>

                  <div className="h-full w-auto border border-gray-300 rounded-xl">
                    4
                  </div>
                </section>





              </div>

            </section>
          </ResizablePanel>

          {/*拖拽分割线（带手柄）*/}
          <ResizableHandle withHandle className="mx-1" />

          {/*右侧卡片*/}
          <ResizablePanel defaultSize={34} minSize={30}>
            <section className="h-full border border-gray-300  pt-4 pb-4 rounded-xl">
              {/* 在这里放置右侧内容 */}
            </section>
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>

       <main>

       </main>
    </div>
  );
}