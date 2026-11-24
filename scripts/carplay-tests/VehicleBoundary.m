#import "VehicleBoundary.h"
#import <objc/runtime.h>
// Simulate only the external vehicle controller. CP templates and handlers are real.
@interface BKGVehicleBoundary : NSObject
@property(nonatomic,strong) NSMutableArray<CPTemplate *> *templates;
@property(nonatomic) NSUInteger roots;
@end
@implementation BKGVehicleBoundary
- (instancetype)init { if ((self = [super init])) _templates = [NSMutableArray new]; return self; }
- (CPTemplate *)rootTemplate { return self.templates.firstObject; }
- (CPTemplate *)topTemplate { return self.templates.lastObject; }
- (void)setRootTemplate:(CPTemplate *)root animated:(BOOL)animated completion:(void (^)(BOOL,NSError *))completion {
 self.roots++; self.templates = [NSMutableArray arrayWithObject:root]; if (completion) completion(YES,nil);
}
- (void)pushTemplate:(CPTemplate *)next animated:(BOOL)animated completion:(void (^)(BOOL,NSError *))completion {
 [self.templates addObject:next]; if (completion) completion(YES,nil);
}
@end
CPInterfaceController *BKGVehicle(void) { return (id)[BKGVehicleBoundary new]; }
CPTemplateApplicationScene *BKGVehicleScene(void) { return (id)[NSObject new]; }
NSUInteger BKGRootChanges(CPInterfaceController *controller) { return [(BKGVehicleBoundary *)(id)controller roots]; }

static IMP BKGOriginalLimit;
static NSUInteger BKGForcedLimit;
static NSUInteger BKGReadLimit(id object, SEL selector) { return BKGForcedLimit; }
void BKGSetVehicleRowLimit(NSUInteger limit) {
 Method method = class_getClassMethod(CPListTemplate.class, @selector(maximumItemCount));
 if (!BKGOriginalLimit) BKGOriginalLimit = method_getImplementation(method);
 BKGForcedLimit = limit;
 method_setImplementation(method, limit ? (IMP)BKGReadLimit : BKGOriginalLimit);
}
